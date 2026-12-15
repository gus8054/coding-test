#include <bits/stdc++.h>
using namespace std;

int main() {
    int a, b, c;
    cin >> a >> b >> c;
    bool isFound = false;
    for(int i = a; i <= b; i++){
        if(i % c == 0){
            isFound = true;
            break;
        }
    }
    if(isFound) cout << "NO";
    else cout << "YES";
    return 0;
}