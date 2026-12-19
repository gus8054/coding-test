#include <bits/stdc++.h>
using namespace std;

void print(int a, int b){
    cout << "(" << a << "," << b << ") ";
}
int main() {
    int n;
    cin >> n;
    for(int i = 0; i < n; i++){
        for(int j = 0; j < n; j++){
            print(n-i, n-j);
        }
        cout << endl;
    }
    return 0;
}