#include <bits/stdc++.h>
using namespace std;

int main() {
    // Please write your code here.
    int n;
    cin >> n;
    int x = 0;
    int value = 1;
    while(value != n){
        x++;
        value *= 2;
    }
    cout << x;
    return 0;
}